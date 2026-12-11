export type RepoSeries = {
	id: string;
	name: string;
	url: string | null;
	isPrivate: boolean;
	total: number;
	recent90d: number;
	prior90d: number;
	daily: number[];
};

export type CommitActivityData = {
	username: string;
	generatedAt: string;
	windowDays: number;
	from: string;
	to: string;
	includesPrivate: boolean;
	source: 'graphql' | 'rest-public';
	days: string[];
	aggregate: number[];
	totalCommits: number;
	recent90dCommits: number;
	prior90dCommits: number;
	activeDays: number;
	longestStreak: number;
	totalRepositories: number;
	topRepos: RepoSeries[];
};
