# Part 3: Drupal + GA/GTM Mini-Test

```php
// src/Controller/ProductController.php
namespace Drupal\custom_products\Controller;

use Symfony\Component\HttpFoundation\JsonResponse;

class ProductController {
  public function json() {
    $products = [
      ['name' => 'Product A', 'price' => 10],
      ['name' => 'Product B', 'price' => 20],
    ];
    return new JsonResponse($products);
  }
}

==== add this for tracking in blade file or Drupal .html or .twig ===
gtag('event', 'click', {
  event_category: 'Product',
  event_label: 'Buy Now'
});

GA4 Measurement ID: G-02QQ83GVYN (example)

<head>
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-578T9VN6');</script>
<!-- End Google Tag Manager -->
</head>

<body>
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-578T9VN6"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
</body>