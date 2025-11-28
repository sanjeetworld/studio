export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  branch: string;
  year: number;
  bio: string;
  skills: string[];
  interests: string[];
  profileRank: string;
};

export type Post = {
  id: string;
  author: User;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: Comment[];
  createdAt: string;
  type: 'General' | 'Event Experience' | 'Team Request';
};

export type Comment = {
  id: string;
  author: User;
  content: string;
  createdAt: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  bannerUrl: string;
  date: string;
  time: string;
  venue: string;
  organizedBy: string;
  seatsLeft: number;
  totalSeats: number;
};

export type Team = {
  id: string;
  name: string;
  event: string;
  description: string;
  rolesNeeded: string[];
  members: User[];
  owner: User;
};
