console.log("./script.js loaded");

const form = document.querySelector('form');

form.addEventListener('submit', async (event) => {
	event.preventDefault();

	try {
		const result = await getFormData(form);
		console.log(result);
	} catch (error) {
		console.error('Error:', error.message);
	}
});

async function getFormData(form) {
	const response = await fetch(form.action, {
		method: 'POST',
		body: new FormData(form),
	});

	if (!response.ok) {
		throw new Error(`HTTP error! ${response.status}`);
	}

	return response.json();
}
