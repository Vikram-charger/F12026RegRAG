const client  = require('../config/supabaseClient');

async function trackQuery(question) {
  const { data } = await client
    .from("user_queries")
    .select("*")
    .eq("question", question)
    .single();

  if (data) {
    await client
      .from("user_queries")
      .update({ count: data.count + 1 })
      .eq("id", data.id);
  } else {
    await client
      .from("user_queries")
      .insert([{ question }]);
  }
}

async function getFrequentQueries() {
  const { data } = await client
    .from("user_queries")
    .select("*")
    .order("count", { ascending: false })
    .limit(5);

  return data;
}

module.exports = { trackQuery, getFrequentQueries };