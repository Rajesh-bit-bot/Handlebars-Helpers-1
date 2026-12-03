import Handlebars from "handlebars";

// Custom currency helper
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// Product template
const productTemplate = `
  <div class="product-card">

    <img
      src="{{thumbnail}}"
      alt="{{title}}"
      class="product-image"
    />

    <h2>{{title}}</h2>

    <p class="price">
      Price: {{formatCurrency price}}
    </p>

    <p class="discount">
      Discount: {{discountPercentage}}%
    </p>

    <div class="tags">
      <h3>Product Tags</h3>

      {{#each tags}}
        <span class="tag {{#if @first}}first-tag{{/if}}">
          {{this}}
        </span>
      {{/each}}
    </div>

  </div>
`;

export default Handlebars.compile(productTemplate);