export interface Props {
  title: string;
  description: string;
  projectUrl: string;
  tags: string[];
  logo?: string;
  type: string;
  forCompany?: string;
  /** Skip the demo modal and open projectUrl directly. */
  linkOnly?: boolean;
  muxPlaybackId?: string;
}
