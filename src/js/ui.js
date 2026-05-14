import { getBlogs, deleteBlog } from './data.js';

export function renderBlogList(container) {
  container.innerHTML = '';

  getBlogs().forEach(blog => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong>${blog.title}</strong>
        <p>${blog.body}</p>
      </div>
      <button data-id="${blog.id}" class="delete-btn">Delete</button>
    `;
    container.appendChild(li);
  });
}

export function bindDeleteEvents(container, deleteCallback) {
  container.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      const id = parseInt(e.target.dataset.id);
      deleteCallback(id);
    }
  });
}