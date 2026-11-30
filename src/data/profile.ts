export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (바꾸면 기존 집계와 끊어짐) */
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 또는 외부 URL */
  avatar: string;
  links: LinkItem[];
};

// TODO: 아래는 보여주기용 더미 값입니다. 실제 이름·소개·사진·링크로 교체하세요.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  avatar: "/profile.svg",
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://github.com",
      description: "만들고 있는 프로젝트",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://www.linkedin.com",
      description: "경력과 이력",
    },
    {
      id: "blog",
      title: "Blog",
      url: "https://velog.io",
      description: "개발 기록과 회고",
    },
  ],
};
