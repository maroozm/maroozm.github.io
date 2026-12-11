#!/usr/bin/env node
// Fetches rolling 6-month (180-day) GitHub commit activity for the site owner,
// including private repositories when GH_ACTIVITY_TOKEN is provided.
//
// Outputs: src/lib/activity/commits.json
// Usage:
//   GH_ACTIVITY_TOKEN=github_pat_... node scripts/fetch-commits.mjs
//   node scripts/fetch-commits.mjs   # falls back to public REST API if no token

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const USERNAME = process.env.GITHUB_USERNAME || 'maroozm';
const WINDOW_DAYS = 180;
const TOP_N = 12; // Store up to 12 repos so 6m / 90d / 30d toggles each rank the true top 5 dynamically.
const OUTPUT_PATH = 'src/lib/activity/commits.json';

// Prefer explicit PAT secret (which has private repo scope); fall back to default GITHUB_TOKEN.
const ACTIVITY_TOKEN = (process.env.GH_ACTIVITY_TOKEN || '').trim();
const FALLBACK_TOKEN = (process.env.GITHUB_TOKEN || '').trim();
const TOKEN = ACTIVITY_TOKEN || FALLBACK_TOKEN;
const HAS_ACTIVITY_PAT = Boolean(ACTIVITY_TOKEN);

function formatDateUtc(date) {
	return date.toISOString().slice(0, 10);
}

function buildDateWindow(days) {
	const end = new Date();
	const endUtc = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate()));
	const startUtc = new Date(endUtc);
	startUtc.setUTCDate(startUtc.getUTCDate() - (days - 1));

	const dates = [];
	const cursor = new Date(startUtc);
	while (cursor <= endUtc) {
		dates.push(formatDateUtc(cursor));
		cursor.setUTCDate(cursor.getUTCDate() + 1);
	}

	return {
		dates,
		fromIso: `${dates[0]}T00:00:00Z`,
		toIso: `${dates[dates.length - 1]}T23:59:59Z`,
		from: dates[0],
		to: dates[dates.length - 1]
	};
}

async function githubGraphql(query, variables, token) {
	const response = await fetch('https://api.github.com/graphql', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${token}`,
			'Content-Type': 'application/json',
			'User-Agent': 'salmandotsh-activity-fetcher'
		},
		body: JSON.stringify({ query, variables })
	});

	if (!response.ok) {
		const text = await response.text();
		throw new Error(`GitHub GraphQL HTTP ${response.status}: ${text.slice(0, 300)}`);
	}

	const payload = await response.json();
	if (payload.errors?.length) {
		throw new Error(`GitHub GraphQL error: ${payload.errors.map((e) => e.message).join('; ')}`);
	}
	return payload.data;
}

const INITIAL_QUERY = `
query ($login: String!, $from: DateTime!, $to: DateTime!) {
	user(login: $login) {
		contributionsCollection(from: $from, to: $to) {
			restrictedContributionsCount
			totalCommitContributions
			contributionCalendar {
				totalContributions
				weeks {
					contributionDays {
						date
						contributionCount
					}
				}
			}
			commitContributionsByRepository(maxRepositories: 100) {
				repository {
					name
					nameWithOwner
					url
					isPrivate
				}
				contributions(first: 100) {
					totalCount
					pageInfo {
						hasNextPage
						endCursor
					}
					nodes {
						occurredAt
						commitCount
					}
				}
			}
		}
	}
}
`;

const REPO_PAGE_QUERY = `
query ($login: String!, $from: DateTime!, $to: DateTime!, $cursor: String!) {
	user(login: $login) {
		contributionsCollection(from: $from, to: $to) {
			commitContributionsByRepository(maxRepositories: 100) {
				repository {
					nameWithOwner
				}
				contributions(first: 100, after: $cursor) {
					pageInfo {
						hasNextPage
						endCursor
					}
					nodes {
						occurredAt
						commitCount
					}
				}
			}
		}
	}
}
`;

// Fine-grained PATs (Contents: Read-only + Metadata: Read-only) do not expose private repos
// in user.contributionsCollection, but they CAN list viewer.repositories and read each repo's
// default-branch commit history directly.
const VIEWER_REPOS_QUERY = `
query ($cursor: String) {
	viewer {
		login
		repositories(
			first: 100
			after: $cursor
			affiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
			orderBy: { field: PUSHED_AT, direction: DESC }
		) {
			pageInfo {
				hasNextPage
				endCursor
			}
			nodes {
				name
				nameWithOwner
				url
				isPrivate
				pushedAt
				owner {
					login
				}
			}
		}
	}
}
`;

const REPO_HISTORY_QUERY = `
query ($owner: String!, $name: String!, $since: GitTimestamp!, $until: GitTimestamp!, $cursor: String) {
	repository(owner: $owner, name: $name) {
		defaultBranchRef {
			target {
				... on Commit {
					history(first: 100, since: $since, until: $until, after: $cursor) {
						pageInfo {
							hasNextPage
							endCursor
						}
						nodes {
							committedDate
							authoredDate
							author {
								name
								email
								user {
									login
								}
							}
						}
					}
				}
			}
		}
	}
}
`;

function isCommitByUser(commit, usernameLower, repoOwnerLower) {
	const authorLogin = commit?.author?.user?.login?.toLowerCase() || '';
	if (authorLogin) {
		return authorLogin === usernameLower;
	}
	// If the commit email is unlinked to a GitHub user, match commits on the user's own repos
	// or commits authored under their handle/name (excluding bots).
	const authorName = (commit?.author?.name || '').toLowerCase();
	const authorEmail = (commit?.author?.email || '').toLowerCase();
	if (authorName.includes('[bot]') || authorEmail.includes('[bot]')) return false;
	if (authorName.includes(usernameLower) || authorEmail.includes(usernameLower)) return true;
	if (authorName.includes('salman') || authorEmail.includes('salman')) return true;
	return repoOwnerLower === usernameLower;
}

async function fetchViewerRepositoriesHistory(window, token, dateIndex) {
	const sinceMs = Date.parse(window.fromIso);
	const usernameLower = USERNAME.toLowerCase();
	const activeRepos = [];
	let totalPrivateSeen = 0;
	let cursor = null;
	let pages = 0;

	while (pages < 5) {
		pages += 1;
		const data = await githubGraphql(VIEWER_REPOS_QUERY, { cursor }, token);
		const conn = data?.viewer?.repositories;
		if (!conn) break;

		let reachedOlder = false;
		for (const repo of conn.nodes || []) {
			if (!repo) continue;
			if (repo.isPrivate) totalPrivateSeen += 1;
			const pushedMs = Date.parse(repo.pushedAt || '');
			if (Number.isFinite(pushedMs) && pushedMs < sinceMs) {
				reachedOlder = true;
				break;
			}
			activeRepos.push(repo);
		}
		if (reachedOlder || !conn.pageInfo?.hasNextPage || !conn.pageInfo?.endCursor) break;
		cursor = conn.pageInfo.endCursor;
	}

	const historyMap = new Map();
	for (const repo of activeRepos) {
		const owner = repo.owner?.login;
		if (!owner || !repo.name) continue;

		const daily = new Array(window.dates.length).fill(0);
		let hCursor = null;
		let hPages = 0;
		try {
			while (hPages < 10) {
				hPages += 1;
				const res = await githubGraphql(
					REPO_HISTORY_QUERY,
					{
						owner,
						name: repo.name,
						since: window.fromIso,
						until: window.toIso,
						cursor: hCursor
					},
					token
				);
				const history = res?.repository?.defaultBranchRef?.target?.history;
				if (!history) break;
				for (const node of history.nodes || []) {
					if (!isCommitByUser(node, usernameLower, owner.toLowerCase())) continue;
					const day = String(node.authoredDate || node.committedDate || '').slice(0, 10);
					const idx = dateIndex.get(day);
					if (idx !== undefined) daily[idx] += 1;
				}
				if (!history.pageInfo?.hasNextPage || !history.pageInfo?.endCursor) break;
				hCursor = history.pageInfo.endCursor;
			}
		} catch (error) {
			console.warn(
				`[fetch-commits] Skipping history for ${repo.nameWithOwner}: ${error instanceof Error ? error.message : String(error)}`
			);
			continue;
		}

		const total = daily.reduce((sum, v) => sum + v, 0);
		if (total > 0) {
			historyMap.set(repo.nameWithOwner, {
				id: repo.nameWithOwner,
				name: repo.name,
				url: repo.isPrivate ? null : repo.url,
				isPrivate: Boolean(repo.isPrivate),
				daily
			});
		}
	}

	console.log(
		`[fetch-commits] viewer.repositories: ${totalPrivateSeen} private repos visible, ${activeRepos.length} pushed in last ${window.dates.length}d, ${historyMap.size} with commits by ${USERNAME}`
	);

	return { historyMap, totalPrivateSeen };
}

async function fetchViaGraphql(window, token) {
	const data = await githubGraphql(
		INITIAL_QUERY,
		{ login: USERNAME, from: window.fromIso, to: window.toIso },
		token
	);

	const collection = data?.user?.contributionsCollection;
	if (!collection) throw new Error(`User "${USERNAME}" not found in GitHub GraphQL response`);

	const dateIndex = new Map(window.dates.map((d, i) => [d, i]));
	const repoMap = new Map();

	const addNodes = (repo, nodes) => {
		const repoId = repo.nameWithOwner || repo.id;
		let entry = repoMap.get(repoId);
		if (!entry) {
			entry = {
				id: repoId,
				name: repo.name,
				url: repo.isPrivate ? null : repo.url,
				isPrivate: Boolean(repo.isPrivate),
				daily: new Array(window.dates.length).fill(0)
			};
			repoMap.set(repoId, entry);
		}
		for (const node of nodes || []) {
			const day = String(node.occurredAt || '').slice(0, 10);
			const idx = dateIndex.get(day);
			if (idx !== undefined) {
				entry.daily[idx] += Number(node.commitCount || 0);
			}
		}
	};

	const reposNeedingMore = [];
	for (const item of collection.commitContributionsByRepository || []) {
		addNodes(item.repository, item.contributions?.nodes);
		if (item.contributions?.pageInfo?.hasNextPage && item.contributions.pageInfo.endCursor) {
			reposNeedingMore.push({
				nameWithOwner: item.repository.nameWithOwner,
				cursor: item.contributions.pageInfo.endCursor
			});
		}
	}

	// Paginate any repo with >100 commit-days inside the 180-day window.
	for (const pending of reposNeedingMore) {
		let cursor = pending.cursor;
		let guard = 0;
		while (cursor && guard < 3) {
			guard += 1;
			const pageData = await githubGraphql(
				REPO_PAGE_QUERY,
				{ login: USERNAME, from: window.fromIso, to: window.toIso, cursor },
				token
			);
			const match = (
				pageData?.user?.contributionsCollection?.commitContributionsByRepository || []
			).find((item) => item.repository.nameWithOwner === pending.nameWithOwner);
			if (!match) break;
			addNodes(repoMap.get(pending.nameWithOwner), match.contributions?.nodes);
			cursor = match.contributions?.pageInfo?.hasNextPage
				? match.contributions.pageInfo.endCursor
				: null;
		}
	}

	// Also query viewer.repositories + commit history directly when GH_ACTIVITY_TOKEN is provided.
	// This captures all private repositories with a Fine-grained PAT (Contents: Read-only).
	let totalPrivateSeen = 0;
	if (HAS_ACTIVITY_PAT) {
		try {
			const viewerResult = await fetchViewerRepositoriesHistory(window, token, dateIndex);
			totalPrivateSeen = viewerResult.totalPrivateSeen;
			for (const [repoId, histRepo] of viewerResult.historyMap.entries()) {
				const existing = repoMap.get(repoId);
				if (!existing) {
					repoMap.set(repoId, histRepo);
				} else {
					existing.isPrivate = existing.isPrivate || histRepo.isPrivate;
					if (existing.isPrivate) existing.url = null;
					for (let i = 0; i < window.dates.length; i += 1) {
						existing.daily[i] = Math.max(existing.daily[i], histRepo.daily[i]);
					}
				}
			}
		} catch (error) {
			console.warn(
				`[fetch-commits] viewer.repositories fallback warning: ${error instanceof Error ? error.message : String(error)}`
			);
		}
	}

	const aggregate = new Array(window.dates.length).fill(0);
	for (const repo of repoMap.values()) {
		for (let i = 0; i < window.dates.length; i += 1) {
			aggregate[i] += repo.daily[i];
		}
	}

	const hasAnyPrivateRepo = [...repoMap.values()].some((repo) => repo.isPrivate);
	const restrictedCount = Number(collection.restrictedContributionsCount || 0);
	if (!hasAnyPrivateRepo && restrictedCount > 0) {
		for (const week of collection.contributionCalendar?.weeks || []) {
			for (const day of week.contributionDays || []) {
				const idx = dateIndex.get(day.date);
				if (idx !== undefined) {
					aggregate[idx] = Math.max(aggregate[idx], Number(day.contributionCount || 0));
				}
			}
		}
	}

	return {
		source: 'graphql',
		includesPrivate: hasAnyPrivateRepo || totalPrivateSeen > 0 || restrictedCount > 0,
		repoMap,
		aggregate
	};
}

async function fetchJsonRest(url) {
	const headers = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'salmandotsh-activity-fetcher'
	};
	if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;
	const response = await fetch(url, { headers });
	if (!response.ok) {
		throw new Error(`GitHub REST HTTP ${response.status} for ${url}`);
	}
	return response.json();
}

async function fetchViaPublicRest(window) {
	const repos = await fetchJsonRest(
		`https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?sort=pushed&per_page=100&type=owner`
	);

	const dateIndex = new Map(window.dates.map((d, i) => [d, i]));
	const repoMap = new Map();
	const sinceMs = Date.parse(window.fromIso);

	const recentlyPushed = (Array.isArray(repos) ? repos : []).filter((repo) => {
		const pushed = Date.parse(repo.pushed_at || '');
		return Number.isFinite(pushed) && pushed >= sinceMs;
	});

	for (const repo of recentlyPushed.slice(0, 20)) {
		const daily = new Array(window.dates.length).fill(0);
		let page = 1;
		while (page <= 5) {
			const commitsUrl = `https://api.github.com/repos/${repo.full_name}/commits?author=${encodeURIComponent(USERNAME)}&since=${encodeURIComponent(window.fromIso)}&until=${encodeURIComponent(window.toIso)}&per_page=100&page=${page}`;
			let commits;
			try {
				commits = await fetchJsonRest(commitsUrl);
			} catch {
				break;
			}
			if (!Array.isArray(commits) || commits.length === 0) break;
			for (const commit of commits) {
				const iso = commit?.commit?.author?.date || commit?.commit?.committer?.date || '';
				const idx = dateIndex.get(iso.slice(0, 10));
				if (idx !== undefined) daily[idx] += 1;
			}
			if (commits.length < 100) break;
			page += 1;
		}
		const total = daily.reduce((sum, n) => sum + n, 0);
		if (total > 0) {
			repoMap.set(repo.full_name, {
				id: repo.full_name,
				name: repo.name,
				url: repo.html_url,
				isPrivate: Boolean(repo.private),
				daily
			});
		}
	}

	const aggregate = new Array(window.dates.length).fill(0);
	for (const repo of repoMap.values()) {
		for (let i = 0; i < window.dates.length; i += 1) {
			aggregate[i] += repo.daily[i];
		}
	}

	return {
		source: 'rest-public',
		includesPrivate: false,
		repoMap,
		aggregate
	};
}

function summarizeSeries(window, fetched) {
	const splitIdx = Math.floor(window.dates.length / 2); // 90d prior vs 90d recent
	const sumSlice = (arr, start, end) => arr.slice(start, end).reduce((acc, v) => acc + v, 0);

	const totalCommits = sumSlice(fetched.aggregate, 0, window.dates.length);
	const prior90dCommits = sumSlice(fetched.aggregate, 0, splitIdx);
	const recent90dCommits = sumSlice(fetched.aggregate, splitIdx, window.dates.length);

	let activeDays = 0;
	let longestStreak = 0;
	let currentStreak = 0;
	for (const count of fetched.aggregate) {
		if (count > 0) {
			activeDays += 1;
			currentStreak += 1;
			if (currentStreak > longestStreak) longestStreak = currentStreak;
		} else {
			currentStreak = 0;
		}
	}

	const allRepos = [...fetched.repoMap.values()]
		.map((repo) => ({
			id: repo.id,
			name: repo.name,
			url: repo.url,
			isPrivate: repo.isPrivate,
			total: sumSlice(repo.daily, 0, window.dates.length),
			prior90d: sumSlice(repo.daily, 0, splitIdx),
			recent90d: sumSlice(repo.daily, splitIdx, window.dates.length),
			daily: repo.daily
		}))
		.filter((repo) => repo.total > 0)
		.sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));

	return {
		username: USERNAME,
		generatedAt: new Date().toISOString(),
		windowDays: window.dates.length,
		from: window.from,
		to: window.to,
		includesPrivate: fetched.includesPrivate,
		source: fetched.source,
		days: window.dates,
		aggregate: fetched.aggregate,
		totalCommits,
		recent90dCommits,
		prior90dCommits,
		activeDays,
		longestStreak,
		totalRepositories: allRepos.length,
		topRepos: allRepos.slice(0, TOP_N)
	};
}

async function main() {
	const window = buildDateWindow(WINDOW_DAYS);
	try {
		const fetched = TOKEN ? await fetchViaGraphql(window, TOKEN) : await fetchViaPublicRest(window);
		const summary = summarizeSeries(window, fetched);
		mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
		writeFileSync(OUTPUT_PATH, JSON.stringify(summary, null, '\t') + '\n');
		console.log(
			`[fetch-commits] Wrote ${OUTPUT_PATH}: ${summary.totalCommits} commits across ${summary.totalRepositories} repos (${summary.from}..${summary.to}, source=${summary.source}, includesPrivate=${summary.includesPrivate})`
		);
	} catch (error) {
		if (existsSync(OUTPUT_PATH)) {
			console.warn(
				`[fetch-commits] Warning: ${error instanceof Error ? error.message : String(error)}. Keeping existing ${OUTPUT_PATH}.`
			);
			return;
		}
		throw error;
	}
}

await main();
