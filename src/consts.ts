// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'CS 스토리';
export const SITE_DESCRIPTION = '이야기로 배우는 컴퓨터 과학';

// 배포 주소에 하위 경로(astro.config 의 base)가 있으면 내부 링크 앞에 붙인다. 없으면 빈 문자열.
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

// 주제 목록. 글을 src/content/blog/<slug>/ 폴더에 넣으면 그 주제에 속한다.
export const TOPICS = [
	{
		slug: 'network',
		name: '네트워크',
		description: '컴퓨터끼리 어떻게 연결되고, 길을 찾고, 대화하는지 정리합니다.',
	},
];
