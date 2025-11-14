<script lang="ts">
    import type { PageProps } from "./$types";

    let {data}: PageProps = $props();
    console.log("data");
    console.log(JSON.stringify(data));
    
</script>