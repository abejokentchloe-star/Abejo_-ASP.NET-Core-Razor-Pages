using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using WebApplication2.Services;

namespace WebApplication2.Pages
{
    public class FinalHomepageModel : PageModel
    {
        private readonly AuthenticatedUser _authenticatedUser;

        public string Username { get; set; } = string.Empty;

        public FinalHomepageModel(AuthenticatedUser authenticatedUser)
        {
            _authenticatedUser = authenticatedUser;
        }

        public IActionResult OnGet()
        {
            // Check if user is logged in using AuthenticatedUser service
            if (!_authenticatedUser.IsAuthenticated())
            {
                // User is not logged in, redirect to Login page
                return RedirectToPage("/Login");
            }

            // Get username from AuthenticatedUser service
            Username = _authenticatedUser.GetUsername() ?? "Guest";

            return Page();
        }

        public IActionResult OnPostLogout()
        {
            // Clear session using AuthenticatedUser service
            _authenticatedUser.Logout();
            return RedirectToPage("/Login");
        }
    }
}
