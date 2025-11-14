<script lang="ts">
    let { adjective }: { adjective: string } = $props();
    const foodList = ['apple', 'banana', 'carrot'];
</script>

<div>
    This card is very {adjective}!
    {#each foodList as food}
        <div>Food item: {food}</div>
    {/each}
</div>