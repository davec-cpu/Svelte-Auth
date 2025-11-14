<!-- Sử dụng @attach để thêm behavior cho phần tử DOM khi nó mount, unmount -->

<script lang="ts">
    import tippy from 'tippy.js';
    
    let show = $state(false);

    function myAttachment(element: HTMLElement) {
        console.log(element);
        return () => {
            console.log('cleaning up');
            
        }
    }

    function toggleDiv(){
        show = !show;
    }
</script>

<button onclick="{toggleDiv}">
    {show ? 'Hide' : 'Show'}
</button>

{#if show}
<div {@attach myAttachment}>
    This div has an attachment behavior.
</div>
{/if}