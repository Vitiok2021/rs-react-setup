export function AboutPage() {
  return (
    <section className="about">
      <h1 className="about__title">Об авторе</h1>
      <p className="about__text">
        Привет! Меня зовут Виктор, я изучаю фронтенд-разработку в RS School. Уже немного разобрался
        с JavaScript и TypeScript, пробовал работать с Angular и написанием тестов, а сейчас активно
        осваиваю React.
      </p>
      <p className="about__text">
        Этот каталог персонажей — моё учебное SPA-приложение на React, TypeScript и React Router.
        Главная цель проекта — разобраться с клиентской маршрутизацией, вложенными макетами и
        хранением состояния поиска, пагинации и выбранной карточки в URL.
      </p>
      <p className="about__text">
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
          Курс RS School React
        </a>
      </p>
    </section>
  );
}
