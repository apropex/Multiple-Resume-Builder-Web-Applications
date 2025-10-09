//

export interface iChildren {
  children: React.ReactNode;
}

export interface iUser {
  name: string;
  email: string;
  profileImageUrl?: string;
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface iUserData {
  user: iUser;
  token: string;
}
