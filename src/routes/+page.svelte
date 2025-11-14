<script>
    import  MyComponent from '../lib/InfoCard.svelte';
    import AwaitBlock from '$lib/AwaitBlock.svelte';
    import SnippetBlock from '$lib/SnippetBlock.svelte';
    import AttachBlock from '$lib/AttachBlock.svelte';
    import BindDerective from '$lib/bind_directive/bindDerective.svelte';
    import BindChecked from '$lib/bind_directive/bindChecked.svelte';
    import Window from '$lib/assets/special_elements/window.svelte';

    let count = $state(0);
    let message = 'Hello, Svelte!';
    
    $inspect(count, message);
</script>

<!-- <MyComponent adjective="nice"></MyComponent> -->
<!-- <AwaitBlock/> -->
<!-- <SnippetBlock></SnippetBlock> -->
<!-- <AttachBlock></AttachBlock> -->
 
<!-- Bind directive -->
<!-- <BindDerective></BindDerective> -->
<!-- <BindChecked></BindChecked> -->
 <Window></Window>

<!-- <h1>Hello and welcome to my site!</h1>
<a href="/about">About my site</a> -->