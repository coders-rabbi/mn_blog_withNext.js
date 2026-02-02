import { BlogPost } from '@/type/intex';
import React from 'react';
import BlogCard from '../components/ui/blogCard';

const BlogPage = async () => {
    const res = await fetch('http://localhost:5000/blogs');
    const blogs = await res.json();
    return (
        <div>
            <h1 className='text-2xl font-semibold text-center mt-5'>MN Tech Blogs</h1>
            <div className='grid grid-cols-3 gap-4 justify-items-center mt-10 mb-10'>
                {
                    blogs.map((blog: BlogPost) =>
                        <BlogCard key={blog.id} blog={blog} />
                    )
                }
            </div>
        </div>
    );
};

export default BlogPage;