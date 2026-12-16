# CP Tweaks

Control panel adjustments for kabocom Statamic sites. Plain JS and CSS, no build step.

- Bard: text alignment is dropped from pasted content (hidden table cell alignment is never rendered on the frontend)
- Bard: headings are shown lighter, so bold text inside a heading is visible

Files: `resources/js/cp-tweaks.js`, `resources/css/cp-tweaks.css`. After changing them, run `php artisan statamic:install` (or `composer dump-autoload`) in the site to republish to `public/vendor/cp-tweaks`.
