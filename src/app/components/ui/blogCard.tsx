import { BlogPost } from '@/type/intex';
import Link from 'next/link';
import React from 'react';

const BlogCard = ({blog}:{blog: BlogPost}) => {
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{blog.title}</h2>
                    <p className='text-gray-500'>{blog.description}</p>
                    <div className="card-actions justify-end">
                        <Link href={`/blogs/${blog.id}`} className="btn btn-primary">Read More</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;