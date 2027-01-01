LESSONS["shopify"] = [
    ["Dùng Shopify", "Using Shopify", [
      ["Làm theme trên máy", "Working on a theme locally",
        "CLI mở bản xem trước nối với cửa hàng thử.",
        "The CLI opens a preview connected to your development store.",
        [[`npm install -g @shopify/cli@latest
shopify theme init my-theme
cd my-theme
shopify theme dev --store my-dev-store`, "", "sh"]]],
      ["Liquid", "Liquid",
        "`{{ }}` in ra, `{% %}` là lệnh. Dấu `|` đưa giá trị qua bộ lọc.",
        "`{{ }}` prints and `{% %}` runs a command. `|` passes a value through a filter.",
        [[`{% for product in collection.products limit: 4 %}
  <a href="{{ product.url }}">
    {{ product.featured_image | image_url: width: 400 | image_tag: loading: "lazy" }}
    <h3>{{ product.title | escape }}</h3>
    {% if product.available %}
      <p>{{ product.price | money }}</p>
    {% else %}
      <p>Sold out</p>
    {% endif %}
  </a>
{% endfor %}`, "", "html"]]],
      ["Lấy sản phẩm cho giao diện riêng", "Products for your own front end",
        "Storefront API dùng GraphQL. Token công khai này được phép để ở trình duyệt.",
        "The Storefront API uses GraphQL. This public token may sit in the browser.",
        [[`query FirstProducts {
  products(first: 4) {
    nodes {
      title
      handle
      priceRange {
        minVariantPrice { amount currencyCode }
      }
    }
  }
}`, "", "graphql"]]]
    ]]
];
