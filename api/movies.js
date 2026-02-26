import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;

export default async function handler(req, res) {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db('sample_mflix');
    const movies = await db.collection('movies')
      .find({})
      .limit(12)
      .project({ title: 1, year: 1, genres: 1, imdb: 1 })
      .toArray();
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  } finally {
    await client.close();
  }
}