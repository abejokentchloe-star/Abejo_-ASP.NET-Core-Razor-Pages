using System.ComponentModel.DataAnnotations;

namespace WebApplication2.Model
{
    public class UserProfile
    {
        public int Id { get; set; }

        [Required(ErrorMessage = "Username is required")]
        [StringLength(50, MinimumLength = 3)]
        public string Username { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [StringLength(100)]
        public string DisplayName { get; set; } = string.Empty;

        [StringLength(500)]
        public string Bio { get; set; } = string.Empty;

        public string ProfilePicture { get; set; } = "/images/default-avatar.png";

        [DataType(DataType.Password)]
        public string? Password { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public DateTime LastLogin { get; set; } = DateTime.Now;
    }
}
