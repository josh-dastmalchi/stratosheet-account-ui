import { User } from './user';

export class AppConfiguration {
  constructor(
    public user: User | null,
    public stratosheetUrl: string,
  ) {}
}
