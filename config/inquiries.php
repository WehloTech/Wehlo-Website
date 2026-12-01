<?php

/*
|--------------------------------------------------------------------------
| Inquiry recipients
|--------------------------------------------------------------------------
|
| Where quotation requests submitted on the website are delivered. Kept on
| the server so the CC list is never exposed in the page source.
|
*/

return [
    'to' => env('INQUIRY_TO', 'inquiries@wehlo.net'),

    'cc' => array_values(array_filter(array_map(
        'trim',
        explode(',', env('INQUIRY_CC', 'faauy@usher.ph,jordangabriel@usher.ph'))
    ))),
];
