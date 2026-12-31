// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeBlack from 'starlight-theme-black';

// 첫 화면(/)은 src/pages/index.astro 의 약력, 블로그는 /blog 아래의 Starlight
export default defineConfig({
	site: 'https://nochank.github.io',
	integrations: [
		starlight({
			title: 'nochank',
			locales: { root: { label: '한국어', lang: 'ko' } },
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/nochank' }],
			plugins: [
				starlightThemeBlack({
					navLinks: [
						{ label: '약력', link: '/' },
						{ label: '블로그', link: '/blog/' },
					],
					docs: { showMarkdownActions: false },
				}),
			],
			customCss: ['./src/styles.css'],
			sidebar: [
				{ label: '블로그 홈', slug: 'blog' },
				{ label: '네트워크', items: [{ autogenerate: { directory: 'blog/network' } }] },
			],
		}),
	],
});
