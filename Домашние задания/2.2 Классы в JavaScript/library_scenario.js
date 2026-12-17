describe('Выдача и возврат издания', () => {
  it('находит издание 1919 года и принимает его после ремонта', () => {
    const library = new Library('Районная библиотека');
    const book = new NovelBook('Герман Гессе', 'Демиан', 1919, 256);
    library.addBook(new Magazine('Смена', 1924, 32));
    library.addBook(book);
    expect(library.findBookBy('releaseDate', 1919)).toBe(book);

    const loan = library.giveBookByName(book.name);
    expect(loan).toBe(book);
    expect(library.findBookBy('name', book.name)).toBeNull();

    loan.state = 30;
    library.addBook(loan);
    expect(library.books.length).toBe(1);

    loan.fix();
    expect(loan.state).toBe(45);
    library.addBook(loan);
    expect(library.findBookBy('name', book.name)).toBe(loan);
  });
});
