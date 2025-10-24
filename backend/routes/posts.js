const express = require('express');
const Post = require('../models/Post');

const router = express.Router();

// Create a new post
router.post('/', async (req, res) => {
  try {
    const { title, content, userId } = req.body;
    
    const post = await Post.create({
      title,
      content, 
      userId
    });

    res.json({ message: 'Post created!', post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



// Delete a post
router.delete('/:id', async (req, res) => {
  try {
    const postId = req.params.id;
    const post = await Post.findByPk(postId);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    await post.destroy();
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a post
router.put('/:id', async (req, res) => {
  try {
    const postId = req.params.id;
    const { title, content } = req.body;
    
    const post = await Post.findByPk(postId);
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    await post.update({
      title,
      content
    });

    res.json({ message: 'Post updated successfully', post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;

