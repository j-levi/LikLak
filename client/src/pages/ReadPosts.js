//ReadPosts.js
import { useEffect, useState } from 'react';
import { supabase } from '../client';
import PostCard       from '../components/PostCard';
import SearchSortBar  from '../components/SearchSortBar';

export default function ReadPosts() {
  const [posts, setPosts]   = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort]     = useState('created_at');

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('posts')
        .select()
        .order(sort, { ascending: sort==='created_at' })
        .ilike('title', `%${search}%`);
      setPosts(data || []);
    })();
  }, [search, sort]);

  const remove = id => setPosts(posts.filter(p=>p.id!==id));

  return (
    <>
      <SearchSortBar
        search={search} setSearch={setSearch}
        sort={sort}     setSort={setSort}
      />
      <div className="grid">
        {posts.map(p=>(
          <PostCard key={p.id} post={p} onDelete={remove}/>
        ))}
      </div>
    </>
  );
}
