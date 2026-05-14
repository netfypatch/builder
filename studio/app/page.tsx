import Link from "next/link";
import { ArrowRight, Eye, LayoutGrid, MousePointerClick, Smartphone } from "lucide-react";

export default function Home() {
	return (
		<main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-slate-50 to-white px-6 py-16 text-slate-900">
			<div className="w-full max-w-4xl text-center">
				<span className="inline-block rounded-full bg-slate-900 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white">
					MVP конструктора
				</span>
				<h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
					Studio
				</h1>
				<p className="mt-4 text-lg text-slate-600">
					Drag-n-drop редактор страниц на Next.js + Tailwind. Перетаскивайте блоки,
					настраивайте свойства, смотрите адаптивное превью.
				</p>

				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<Link
						href="/editor"
						className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
					>
						Открыть редактор <ArrowRight size={16} />
					</Link>
					<Link
						href="/preview"
						className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50"
					>
						<Eye size={16} /> Превью
					</Link>
				</div>
			</div>

			<div className="mt-16 grid w-full max-w-4xl gap-4 sm:grid-cols-3">
				<FeatureCard
					icon={<LayoutGrid size={20} />}
					title="9 блоков"
					body="Section, Container, Columns, Heading, Text, Button, Image, Spacer, Divider."
				/>
				<FeatureCard
					icon={<MousePointerClick size={20} />}
					title="Drag-n-drop"
					body="Перетаскивайте из библиотеки, сортируйте внутри страницы, вкладывайте в контейнеры."
				/>
				<FeatureCard
					icon={<Smartphone size={20} />}
					title="Адаптивно"
					body="Превью для desktop, tablet, mobile. Колонки сворачиваются автоматически."
				/>
			</div>

			<p className="mt-16 text-xs text-slate-400">
				Следующие версии: CMS-коллекции и динамические страницы, формы и сбор данных,
				публикация и экспорт.
			</p>
		</main>
	);
}

function FeatureCard({
	icon,
	title,
	body,
}: {
	icon: React.ReactNode;
	title: string;
	body: string;
}) {
	return (
		<div className="rounded-lg border border-slate-200 bg-white p-5 text-left">
			<span className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-white">
				{icon}
			</span>
			<h3 className="mt-3 text-base font-semibold">{title}</h3>
			<p className="mt-1 text-sm text-slate-600">{body}</p>
		</div>
	);
}
