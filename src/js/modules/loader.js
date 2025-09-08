function loaderModule() {
  return new Promise(resolve => {
    const loader = document.querySelector('#loader')

    // Отключаем автоматическое восстановление скролла браузером
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }

    // Показываем лоадер
    loader.classList.add('is-active')
    document.body.style.overflow = 'hidden' // блокируем скролл на время лоадера

    function hideLoader() {
      setTimeout(() => {
        loader.classList.remove('is-active')
        document.body.style.overflow = '' // разблокируем скролл

        resolve() // сигнал, что лоадер завершился
      }, 800)
    }

    window.addEventListener('load', hideLoader)
  })
}

export default loaderModule
