import express from "express";
const router = express.Router();
import postController from "./controllers/postController.js";

// Map routes to controller methods
router.get('/', postController.getPosts);
router.post('/', postController.createPost);
router.put('/:id', postController.updatePost);
router.delete('/:id', postController.deletePost);

export default router;
