using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using WebApplication2.Model;
using WebApplication2.Services;

namespace WebApplication2.Pages
{
    public class LoginModel : PageModel
    {
        private readonly AuthenticatedUser _authenticatedUser;

        [BindProperty]
        public Users LoginUser { get; set; } = new Users();

        public string? ErrorMessage { get; set; }

        public LoginModel(AuthenticatedUser authenticatedUser)
        {
            _authenticatedUser = authenticatedUser;
        }

        public void OnGet()
        {
            // Clear any existing session on login page load
            HttpContext.Session.Clear();
        }

        public IActionResult OnPost()
        {
            if (!ModelState.IsValid)
            {
                return Page();
            }

            // Check if credentials match
            if (LoginUser.Username == "Admin" && LoginUser.Password == "Admin123")
            {
                // Use AuthenticatedUser service to log in
                _authenticatedUser.Login(
                    LoginUser.Username,
                    $"{LoginUser.Username.ToLower()}@robotsystem.com",
                    LoginUser.Username
                );

                // Redirect to Profile page after successful login
                return RedirectToPage("/Profile");
            }
            else
            {
                ErrorMessage = "Invalid username or password. Please try again.";
                return Page();
            }
        }
    }
}
