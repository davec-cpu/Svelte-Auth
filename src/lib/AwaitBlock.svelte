<script lang="ts">
    let usePromise = fetch("https://jsonplaceholder.typicode.com/todos")
    .then(res => res.json());   
</script>

{#await usePromise}
    <p>Loading...</p>
{:then todos}
    {#each todos as work}
        <p>Title: {work.title}</p>
        <p>Done yet?: {work.completed}</p>
    {/each}
{:catch erro}
    <p>Error: {erro.message}</p>
{/await}