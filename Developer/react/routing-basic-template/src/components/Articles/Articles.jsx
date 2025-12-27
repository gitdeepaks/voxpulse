import { useSearchParams } from "react-router-dom";

const dummyArticles = [
	{
		id: 1,
		title: "The Evolution of Neural Networks in 2025",
		views: 12540,
		categories: ["AI", "Machine Learning"],
	},
	{
		id: 2,
		title: "Optimizing React Performance for Large Apps",
		views: 8900,
		categories: ["Frontend", "React", "Performance"],
	},
	{
		id: 3,
		title: "Understanding Microservices Architecture",
		views: 15600,
		categories: ["Backend", "System Design"],
	},
	{
		id: 4,
		title: "A Guide to Modern CI/CD Pipelines",
		views: 4300,
		categories: ["DevOps", "Automation"],
	},
	{
		id: 5,
		title: "Introduction to Rust for C++ Developers",
		views: 6700,
		categories: ["Programming", "Rust"],
	},
	{
		id: 6,
		title: "Ethical Implications of Generative AI",
		views: 2102211300,
		categories: ["AI", "Ethics", "Tech"],
	},
];

const Articles = () => {
	const [searchParam, setSearchParam] = useSearchParams();
	const sortBy = searchParam.get("sortBy");
	const category = searchParam.get("category");
	const sortByViews = searchParam.get("sortByViews");

	let filterArticle = dummyArticles;

	const handleBySort = () => {
		setSearchParam({
			sortByViews: "true",
			category: "AI",
		});
	};

	if (category) {
		filterArticle = filterArticle.filter((article) =>
			article.categories.includes(category),
		);
	}

	if (sortByViews === "true") {
		filterArticle = [...filterArticle].sort((a, b) => b.views - a.views);
	}

	return (
		<div>
			<h2>
				Articles
				<p>
					SortBy: {sortBy || sortByViews === "true" ? "views" : " none"}
					Category: {category || "none"}
				</p>
			</h2>
			<button onClick={handleBySort} type="button">
				Sort By Views
			</button>
			<ul>
				{filterArticle.map((article) => {
					return (
						<li key={article.id}>
							{article.title} - {article.views} views ({article.categories})
						</li>
					);
				})}
			</ul>
		</div>
	);
};

export default Articles;
