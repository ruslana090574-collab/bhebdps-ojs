document.querySelectorAll('.menu__link').forEach((link) => {
  link.onclick = () => {
    const item = link.closest('.menu__item');
    const submenu = item.querySelector(':scope > .menu_sub');
    if (!submenu) {
      return true;
    }

    const menu = item.closest('.menu_main');
    menu.querySelectorAll('.menu_sub.menu_active').forEach((openMenu) => {
      if (openMenu !== submenu) {
        openMenu.classList.remove('menu_active');
      }
    });
    submenu.classList.toggle('menu_active');
    return false;
  };
});
