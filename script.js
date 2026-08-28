const jokeBtn = document.querySelector('#joke-btn');
const jokeContainer = document.querySelector('.joke-container');
const loading = document.querySelector('.loading')

const getJoke = async () => {
  loading.style.display = 'block';
  jokeContainer.style.display = 'none';
  jokeBtn.disabled = true;

  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');

    if (!response.ok) {
      throw new Error('Unable to fetch joke. Please try again.');
    }

    const data = await response.json();

    jokeContainer.textContent = `${data.setup} `;
    setTimeout(() => {
      const punchline = document.createElement('span');
      punchline.textContent = `${data.punchline}`
      jokeContainer.append(punchline);
      jokeBtn.disabled = false;
    }, 2000)

  } catch (error) {
    jokeContainer.textContent = error.message;

  } finally {
    loading.style.display = 'none';
    jokeContainer.style.display = 'block';
  }
}

jokeBtn.addEventListener('click', getJoke);