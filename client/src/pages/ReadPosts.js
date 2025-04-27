// src/pages/ReadPosts.js
import { useEffect, useState } from 'react';
import { supabase } from '../client';
import PostCard      from '../components/PostCard';
import SearchSortBar from '../components/SearchSortBar';

export default function ReadPosts() {
  const [posts, setPosts]   = useState([]);
  const [search, setSearch] = useState('');

  // initialize sort from localStorage (fall back to 'created_at')
  const [sort, setSort] = useState(() =>
    window.localStorage.getItem('sort') || 'created_at'
  );

  // whenever sort changes, persist it
  useEffect(() => {
    window.localStorage.setItem('sort', sort);
  }, [sort]);

  useEffect(() => {
    (async () => {
      let query = supabase
        .from('posts')
        .select()
        .ilike('title', `%${search}%`);

      if (sort === 'upvotes') {
        query = query
          .order('upvotes',    { ascending: false })
          .order('created_at', { ascending: false });
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data, error } = await query;
      if (error) {
        console.error('ReadPosts error:', error);
        setPosts([]);
      } else {
        setPosts(data);
      }
    })();
  }, [search, sort]);

  const remove = id => setPosts(posts.filter(p => p.id !== id));

  return (
    <>
      <SearchSortBar
        search={search} setSearch={setSearch}
        sort={sort}     setSort={setSort}
      />
      <div className="grid">
        {posts.map(p => (
          <PostCard key={p.id} post={p} onDelete={remove}/>
        ))}
      </div>
    </>
  );
}
