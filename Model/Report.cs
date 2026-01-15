using System.ComponentModel.DataAnnotations;

namespace WebApplication2.Model
{
    public class Report
    {
        [Key]
        [Display(Name = "Report ID")]
        public int ReportId { get; set; }

        [Required]
        [StringLength(100)]
        [Display(Name = "Report Name")]
        public required string ReportName { get; set; }
    }
}
