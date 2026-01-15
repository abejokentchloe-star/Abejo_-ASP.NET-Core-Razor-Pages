using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using WebApplication2.Model;
using WebApplication2.Services;

namespace WebApplication2.Pages
{
    public class ProfileModel : PageModel
    {
        private readonly AuthenticatedUser _authenticatedUser;

        public UserProfile? UserProfile { get; set; }

        public ProfileModel(AuthenticatedUser authenticatedUser)
        {
            _authenticatedUser = authenticatedUser;
        }

        public IActionResult OnGet()
        {
            // Check if user is authenticated
            if (!_authenticatedUser.IsAuthenticated())
            {
                return RedirectToPage("/Login");
            }

            // Get user profile from session
            UserProfile = _authenticatedUser.GetUserProfile();

            return Page();
        }

        public IActionResult OnPostLogout()
        {
            // Logout user
            _authenticatedUser.Logout();
            return RedirectToPage("/Login");
        }
    }
}
