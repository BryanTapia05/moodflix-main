import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

export const updateSearchCount = async (searchTerm, movie) => {
  try {
    const { data } = await supabase
      .from('metrics')
      .select()
      .eq('searchTerm', searchTerm)

    if (data.length > 0) {
      await supabase
        .from('metrics')
        .update({ count: data[0].count + 1 })
        .eq('id', data[0].id)
    } else {
      await supabase
        .from('metrics')
        .insert({
          searchTerm,
          count: 1,
          movie_id: movie.id,
          poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        })
    }
  } catch (error) {
    console.error(error)
  }
}

export const getTrendingMovies = async () => {
  try {
    const { data } = await supabase
      .from('metrics')
      .select()
      .order('count', { ascending: false })
      .limit(5)

    return data
  } catch (error) {
    console.error(error)
  }
}