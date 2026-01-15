using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.ComponentModel.DataAnnotations;
using WebApplication2.Model;
using WebApplication2.Services;

namespace WebApplication2.Pages
{
    public class ProfileSettingsModel : PageModel
    {
        private readonly AuthenticatedUser _authenticatedUser;

        public UserProfile? CurrentProfile { get; set; }

        [BindProperty]
        public ProfileInputModel ProfileInput { get; set; } = new ProfileInputModel();

        public string? SuccessMessage { get; set; }
        public string? ErrorMessage { get; set; }

        public ProfileSettingsModel(AuthenticatedUser authenticatedUser)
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

            // Load current profile
            CurrentProfile = _authenticatedUser.GetUserProfile();

            // Pre-populate form with current data
            if (CurrentProfile != null)
            {
                ProfileInput.DisplayName = CurrentProfile.DisplayName;
                ProfileInput.Email = CurrentProfile.Email;
                ProfileInput.Bio = CurrentProfile.Bio;
                ProfileInput.ProfilePicture = CurrentProfile.ProfilePicture;
            }

            return Page();
        }

        public IActionResult OnPost()
        {
            // Reload current profile for display
            CurrentProfile = _authenticatedUser.GetUserProfile();

            if (!ModelState.IsValid)
            {
                ErrorMessage = "Please correct the errors below.";
                return Page();
            }

            // Check if user is authenticated
            if (!_authenticatedUser.IsAuthenticated())
            {
                return RedirectToPage("/Login");
            }

            // Validate password change if provided
            if (!string.IsNullOrEmpty(ProfileInput.NewPassword))
            {
                if (string.IsNullOrEmpty(ProfileInput.CurrentPassword))
                {
                    ErrorMessage = "Please enter your current password to change it.";
                    return Page();
                }

                if (ProfileInput.CurrentPassword != "Admin123")
                {
                    ErrorMessage = "Current password is incorrect.";
                    return Page();
                }

                if (ProfileInput.NewPassword != ProfileInput.ConfirmPassword)
                {
                    ErrorMessage = "New password and confirmation do not match.";
                    return Page();
                }

                // In a real app, you would hash and save the password
                // For now, we'll just show a success message
            }

            // Update profile
            _authenticatedUser.UpdateProfile(
                ProfileInput.DisplayName ?? CurrentProfile?.DisplayName ?? "User",
                ProfileInput.Email ?? CurrentProfile?.Email ?? "user@example.com",
                ProfileInput.Bio ?? string.Empty,
                string.IsNullOrEmpty(ProfileInput.ProfilePicture) ? null : ProfileInput.ProfilePicture
            );

            SuccessMessage = "Profile updated successfully!";

            // Reload profile to show updated data
            CurrentProfile = _authenticatedUser.GetUserProfile();
            if (CurrentProfile != null)
            {
                ProfileInput.DisplayName = CurrentProfile.DisplayName;
                ProfileInput.Email = CurrentProfile.Email;
                ProfileInput.Bio = CurrentProfile.Bio;
                ProfileInput.ProfilePicture = CurrentProfile.ProfilePicture;
            }

            // Clear password fields
            ProfileInput.CurrentPassword = null;
            ProfileInput.NewPassword = null;
            ProfileInput.ConfirmPassword = null;

            return Page();
        }

        public class ProfileInputModel
        {
            [Required(ErrorMessage = "Display name is required")]
            [StringLength(100, MinimumLength = 2, ErrorMessage = "Display name must be between 2 and 100 characters")]
            public string? DisplayName { get; set; }

            [Required(ErrorMessage = "Email is required")]
            [EmailAddress(ErrorMessage = "Invalid email address")]
            public string? Email { get; set; }

            [StringLength(500, ErrorMessage = "Bio cannot exceed 500 characters")]
            public string? Bio { get; set; }

            [Url(ErrorMessage = "Please enter a valid URL")]
            public string? ProfilePicture { get; set; }

            [DataType(DataType.Password)]
            public string? CurrentPassword { get; set; }

            [DataType(DataType.Password)]
            [StringLength(100, MinimumLength = 6, ErrorMessage = "Password must be at least 6 characters")]
            public string? NewPassword { get; set; }

            [DataType(DataType.Password)]
            [Compare("NewPassword", ErrorMessage = "Password and confirmation do not match")]
            public string? ConfirmPassword { get; set; }
        }
    }
}
