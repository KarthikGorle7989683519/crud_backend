// In-memory posts storage
let posts = [
  {
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
  }
];

// ✅ Display all posts
exports.getPosts = (req, res) => {
  res.json(posts);
};

// ✅ Create a new post
exports.createPost = (req, res) => {
  const { title, body } = req.body;
  const newPost = {
    id: posts.length + 1,
    title,
    body
  };
  posts.push(newPost);
  res.status(201).json(newPost);
};

// ✅ Update a post by ID
exports.updatePost = (req, res) => {
  const { id } = req.params;
  const { title, body } = req.body;
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) return res.status(404).json({ message: "Post not found" });

  post.title = title || post.title;
  post.body = body || post.body;

  res.json(post);
};

// ✅ Delete a post by ID
exports.deletePost = (req, res) => {
  const { id } = req.params;
  const index = posts.findIndex(p => p.id === parseInt(id));

  if (index === -1) return res.status(404).json({ message: "Post not found" });

  const deletedPost = posts.splice(index, 1);
  res.json(deletedPost);
};