export interface VideoMetadata {
  titles: string[];
  description: string;
  tags: string[];
  thumbnailText: string[];
  hashtags: string[];
}

export enum Platform {
  YOUTUBE = 'YouTube',
  FACEBOOK = 'Facebook'
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  data: VideoMetadata | null;
}
