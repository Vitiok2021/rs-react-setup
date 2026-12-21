export function AboutPage() {
  return (
    <section className="about">
      <h1 className="about__title">About the Author</h1>
      <p className="about__text">
        Hi! My name is Viktor, and I am studying frontend development at RS School. I have already
        gained some experience with JavaScript and TypeScript, tried working with Angular and
        writing tests, and am now actively learning React.
      </p>
      <p className="about__text">
        This character catalog is my learning SPA built with React, TypeScript, and React Router.
        The main goal of the project is to master client-side routing, nested layouts, and storing
        search, pagination, and selected item state in the URL.
      </p>
      <p className="about__text">
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
          RS School React Course
        </a>
      </p>
    </section>
  );
}
