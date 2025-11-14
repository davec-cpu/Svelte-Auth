<script lang="ts">
    let checked = $state(false); 
</script>

<form>
    <input type="checkbox" bind:checked defaultChecked={true}/>
    <button onclick = {() => checked = !checked} type="button">
        Toggle Checked
    </button>
</form>
