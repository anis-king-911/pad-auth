function useForms(selector) {
  if (typeof selector === 'string') {
    const HtmlFormElement = document.querySelector(selector);
    if (!HtmlFormElement) {
      throw new Error('Invalid selector, element not found');
    }
  } else if (!(selector instanceof HTMLElement)) {
    throw new Error('Invalid parameter, must be a string or HTMLElement');
  }

  const FormEntries = new FormData(selector).entries();
  const reObject = Object.fromEntries(FormEntries);
  
  return reObject;
}

export default useForms;