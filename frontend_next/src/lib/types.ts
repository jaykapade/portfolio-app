export type SanityImageSource = {
  _type?: string;
  asset: { _ref: string; _type?: string };
};

type SanityDoc = { _id: string };

export type About = SanityDoc & {
  title: string;
  description: string;
  imgUrl: SanityImageSource;
};

export type Work = SanityDoc & {
  title: string;
  description: string;
  projectLink?: string;
  codeLink?: string;
  imgUrl?: SanityImageSource;
  tags?: string[];
};

export type Skill = SanityDoc & {
  name: string;
  bgColor?: string;
  icon: SanityImageSource;
  priority?: number;
};

export type ExperienceWork = {
  _key: string;
  name: string;
  company: string;
  desc: string;
};

export type Experience = SanityDoc & {
  year: string;
  works?: ExperienceWork[];
};

export type Testimonial = SanityDoc & {
  name: string;
  company: string;
  feedback: string;
  imgurl: SanityImageSource;
};
