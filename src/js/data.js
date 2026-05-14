const STORAGE_KEY = 'blogs';
let blogs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

export function getBlogs() {
  return blogs;
}

export function addBlog(blog) {
  blogs.push(blog);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}

export function deleteBlog(id) {
  blogs = blogs.filter(blog => blog.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}