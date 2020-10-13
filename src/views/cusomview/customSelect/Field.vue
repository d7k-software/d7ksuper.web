<template>
<div class="custom-item">
    <DxTextBox :value="fieldData && fieldData[oneColumn].trim()+'-'+fieldData[twoColumn]" :read-only="true" class="product-name" />
</div>
</template>

<script>
import DxTextBox from 'devextreme-vue/text-box';

export default {
    components: {
        DxTextBox
    },
    props: {
        fieldData: {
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
