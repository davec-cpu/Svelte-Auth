<script lang="ts">
    let key = $state();
    let keyCode = $state();

    function onKeydown(event: KeyboardEvent){
        key = event.key;
        console.log("key pressed");
        console.log(key);
        
    }
</script>

<svelte:window on:keydown={onkeydown}/>

<div style="text-align: center; padding:2rem;">
    {#if key}
        <kbd>{key === ' ' ? 'space' : key}</kbd>
        <p>keyCode: {key}</p>
    {:else}
        <p>Focus this window and press any key</p>
    {/if}
</div>