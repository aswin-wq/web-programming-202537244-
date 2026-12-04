import { useMemo, useState } from 'react';
import './App.css';
import FilterBar from './components/FilterBar';
import ProductCard from './components/ProductCard';
import ProjectList from './components/ProjectList';

const projects = [
  {
    id: 1,
    title: 'Book Search App',
    description: 'A responsive book discovery app using the Open Library API.',
    tech: ['React', 'CSS', 'Node'],
    github: 'https://github.com/aswin-wq/webpro-book-search',
    demo: 'https://aswin-wq.github.io/webpro-book-search/'
  },
  {
    id: 2,
    title: 'Portfolio Archive',
    description: 'A searchable archive for weekly web programming assignments.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/aswin-wq/web-programming-202537244-',
    demo: 'https://aswin-wq.github.io/web-programming-202537244-/'
  },
  {
    id: 3,
    title: 'GitHub Pages Demo',
    description: 'A deployed GitHub Pages project with custom navigation and 404 support.',
    tech: ['React', 'Node', 'CSS'],
    github: 'https://github.com/aswin-wq/webpro-w9',
    demo: 'https://aswin-wq.github.io/webpro-w9/'
  }
];

function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const technologies = ['All', 'React', 'Node', 'CSS'];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.tech.includes(activeFilter));
  }, [activeFilter]);

  return (
    <main className="portfolio-app">
      <header className="portfolio-header">
        <p className="eyebrow">Selected work</p>
        <h1>Portfolio Gallery</h1>
        <p className="subtitle">A collection of web projects and class assignments.</p>
      </header>

      <section className="product-showcase" aria-labelledby="product-showcase-title">
        <h2 id="product-showcase-title">Product Card Challenge</h2>
        <ProductCard
          name="Wireless Earbuds"
          price={89000}
          rating={4.5}
          inStock={true}
        />
      </section>

      <FilterBar
        technologies={technologies}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <ProjectList projects={filteredProjects} />
    </main>
  );
}

export default App;
