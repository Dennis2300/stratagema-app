<template>
  <article class="min-h-64 p-4">
    <h2 class="text-center">Recent Released Characters</h2>
  </article>
</template>
<script setup>
const {
  data: new_characters,
  pending,
  error,
} = useAsyncData("new_characters", async () => {
  const { data, error } = await supabase
    .schema("genshin_impact")
    .from("characters")
    .select(
      "*, vision:vision_id(name), weapon_type:weapon_type_id(name), main_stat, rarity",
    )
    .eq("is_new", true);
  if (error) throw error;

  return data;
});
</script>
