function ListeCourses({ articles }) {
    return (
        <div>
            {articles.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>La liste est vide.</p>
            ) : (
                <ul>
                    {articles.map((article, index) => (
                        <li key={index} style={{ gap: '10px' }}>
                            {article}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ListeCourses;