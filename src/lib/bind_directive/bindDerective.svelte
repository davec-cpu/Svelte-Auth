<script lang="ts">
    let width = $state(100);
    let area = $derived(width * 2);
</script>

<input type="range" min="0" max="200" bind:value={width}/>
<p>Width: {width}</p> 
<p>Area (derived): {area}</p>