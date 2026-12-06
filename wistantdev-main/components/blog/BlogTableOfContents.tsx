"use client";

type Heading = {title: string; id: string};

export default function BlogTableOfContents({headings, desktop = false}: {headings: Heading[]; desktop?: boolean}) {
    if (!headings.length) return null;

    return <nav aria-label="Table of contents" className={`${desktop ? 'sticky top-8 hidden lg:block' : 'my-8 lg:hidden'} rounded-xl border border-border-light bg-card p-5`}>
        <h2 className="mb-3 font-bold text-text-primary">In this article</h2>
        <ol className="list-decimal space-y-3 pl-5 text-sm text-text-secondary">
            {headings.map(item => <li key={item.id}><a className="hover:text-primary focus-visible:outline focus-visible:outline-2" href={`#${item.id}`} onClick={event => {
                event.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({behavior: 'smooth'});
                window.history.pushState(null, '', `#${item.id}`);
            }}>{item.title}</a></li>)}
        </ol>
    </nav>;
}
