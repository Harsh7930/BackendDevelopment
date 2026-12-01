const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({ title: { type: String, required: true, trim: true, minlength: 3 }, body: { type: String, required: true }, tags: [String] }, { timestamps: true });
const Post = mongoose.model('Post', postSchema);
async function main() { await mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/lecture15'); const post = await Post.create({ title: 'Mongoose validation', body: 'A validated blog post.', tags: ['mongodb', 'node'] }); console.log(post.toJSON()); await mongoose.disconnect(); }
main().catch(error => { console.error(error.message); process.exitCode = 1; });
