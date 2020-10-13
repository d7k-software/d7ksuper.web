<template>
<div class="custom-item">
    <div class="product-name">
        {{ itemData[oneColumn] }} - {{ itemData[twoColumn] }}
    </div>
</div>
</template>

<script>
export default {
    props: {
        itemData: {
            type: Object,
            default: () => {}
        },
        oneColumn: {
            type: String,
            default: () => 'KOD'
        },
        twoColumn: {
            type: String,
            default: () => 'AD'
        }
    }
};
</script>
