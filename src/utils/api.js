export const fetchMovies = async () => {
  try {
    const res = await fetch("https://imdbapi.dev/api/v1/titles?limit=50");
    const data = await res.json();

    if (data.titles) return data.titles;
    else throw new Error("IMDb failed");
  } catch (err) {
    console.log("Fallback API used");

    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();

    return data.products;
  }
};